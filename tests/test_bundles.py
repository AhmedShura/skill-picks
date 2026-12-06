"""Packaging checks. Run: python3 -m unittest discover -s tests -v."""

import importlib.util
from pathlib import Path
import re
import shutil
import tempfile
import unittest
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("bundle_skills", ROOT / "scripts/bundle_skills.py")
bundles = importlib.util.module_from_spec(spec)
spec.loader.exec_module(bundles)


class BundleTests(unittest.TestCase):
    def assert_local_links(self, path, boundary):
        text = path.read_text()
        text = re.sub(r'<!--.*?-->', '', text, flags=re.S)
        text = re.sub(r'```.*?```', '', text, flags=re.S)
        for link in re.findall(r'\[[^\]]*\]\(([^)]+)\)', text):
            parsed = urlsplit(link)
            if parsed.scheme or link.startswith(('#', '/')):
                continue
            target = (path.parent / unquote(parsed.path)).resolve()
            self.assertTrue(target.is_relative_to(boundary), f'{path}: escapes boundary: {link}')
            self.assertTrue(target.exists(), f'{path}: missing {link}')

    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        for name in bundles.RESOURCE_FILES:
            shutil.copy2(ROOT / name, self.root / name)
        for name in bundles.RESOURCES:
            shutil.copytree(ROOT / name, self.root / name)
        for name in bundles.SKILLS:
            destination = self.root / "skills" / name
            destination.mkdir(parents=True)
            shutil.copy2(ROOT / "skills" / name / "SKILL.md", destination)

    def test_repository_bundles_are_current(self):
        self.assertEqual(bundles.bundle(ROOT, check=True), [])

    def test_shipped_skill_inventory_and_resources(self):
        expected = {'specs'}
        shipped = {path.parent.name for path in (ROOT / 'skills').glob('*/SKILL.md')}
        self.assertEqual(expected, shipped)
        for name in sorted(shipped):
            skill = ROOT / 'skills' / name
            with self.subTest(skill=name):
                self.assertTrue((skill / 'LICENSE').is_file())
                metadata = (skill / 'SKILL.md').read_text().split('---', 2)[1]
                self.assertIn(f'\nname: {name}\n', metadata)
                for document in skill.rglob('*.md'):
                    self.assert_local_links(document, skill)

    def test_spec_templates_have_consistent_heading_hierarchy(self):
        for path in (ROOT / 'templates').glob('*.md'):
            if path.name == 'AGENTS.md':
                continue
            with self.subTest(template=path.name):
                text = re.sub(r'<!--.*?-->', '', path.read_text(), flags=re.S)
                text = re.sub(r'```.*?```', '', text, flags=re.S)
                levels = [len(mark) for mark in re.findall(r'^(#{1,6}) ', text, re.M)]
                self.assertEqual(levels.count(1), 1)
                self.assertEqual(levels[0], 1)
                for previous, current in zip(levels, levels[1:]):
                    self.assertLessEqual(current, previous + 1)

    def test_missing_and_changed_licenses_are_detected_and_repaired(self):
        bundles.bundle(self.root)
        license_path = self.root / 'skills' / 'specs' / 'LICENSE'
        for previous in (None, b'Outdated license.\n'):
            with self.subTest(previous=previous):
                if previous is None:
                    license_path.unlink()
                else:
                    license_path.write_bytes(previous)
                self.assertIn(str(license_path.relative_to(self.root)),
                              bundles.bundle(self.root, check=True))
                if previous is None:
                    self.assertFalse(license_path.exists())
                else:
                    self.assertEqual(license_path.read_bytes(), previous)
                bundles.bundle(self.root)
                self.assertEqual(license_path.read_bytes(), (self.root / 'LICENSE').read_bytes())
                self.assertEqual(bundles.bundle(self.root, check=True), [])

    def test_license_symlink_is_rejected_before_writing(self):
        target = self.root / 'skills' / bundles.SKILLS[-1] / 'LICENSE'
        target.symlink_to(self.root / 'LICENSE')
        original = (self.root / 'LICENSE').read_bytes()
        with self.assertRaises(ValueError):
            bundles.bundle(self.root)
        self.assertEqual((self.root / 'LICENSE').read_bytes(), original)
        self.assertFalse((target.parent / 'guides').exists())

    def test_maintained_document_links_resolve(self):
        paths = [ROOT / 'README.md']
        for folder in ('guides', 'templates', 'example'):
            paths.extend((ROOT / folder).rglob('*.md'))
        for path in paths:
            with self.subTest(path=path.relative_to(ROOT)):
                self.assert_local_links(path, ROOT)

    def test_check_does_not_write_and_sync_is_idempotent(self):
        before = sorted(self.root.rglob("*"))
        self.assertTrue(bundles.bundle(self.root, check=True))
        self.assertEqual(before, sorted(self.root.rglob("*")))
        self.assertTrue(bundles.bundle(self.root))
        self.assertEqual(bundles.bundle(self.root), [])
        self.assertEqual(bundles.bundle(self.root, check=True), [])

    def test_changes_and_removed_resources_sync_without_touching_entrypoints(self):
        bundles.bundle(self.root)
        entrypoints = {name: (self.root / 'skills' / name / 'SKILL.md').read_bytes() for name in bundles.SKILLS}
        source = self.root / "guides" / "engineering-guide.md"
        source.write_text(source.read_text() + '\nExtra writing guidance.\n')
        removed = self.root / "templates" / "behavior.md"
        removed.unlink()
        self.assertTrue(bundles.bundle(self.root, check=True))
        bundles.bundle(self.root)
        for name in bundles.SKILLS:
            skill = self.root / "skills" / name
            self.assertEqual((skill / "guides/engineering-guide.md").read_bytes(), source.read_bytes())
            self.assertFalse((skill / "templates/behavior.md").exists())
            self.assertEqual((skill / "SKILL.md").read_bytes(), entrypoints[name])

    def test_retired_bundles_are_detected_and_removed_without_changing_other_files(self):
        shutil.copytree(ROOT / 'example', self.root / 'example')
        for name in bundles.SKILLS:
            skill = self.root / 'skills' / name
            shutil.copytree(self.root / 'example', skill / 'example')
            (skill / 'notes.md').write_text('Unrelated skill file.\n')
            (skill / 'agents').mkdir()
            (skill / 'agents/openai.yaml').write_text('interface: {}\n')
        snapshot = {p.relative_to(self.root): p.read_bytes() for p in self.root.rglob('*') if p.is_file()}
        differences = bundles.bundle(self.root, check=True)
        self.assertTrue(any('/example/' in name for name in differences))
        self.assertEqual(snapshot, {p.relative_to(self.root): p.read_bytes() for p in self.root.rglob('*') if p.is_file()})
        bundles.bundle(self.root)
        for relative, content in snapshot.items():
            if relative.parts[0] == 'skills' and relative.parts[2] == 'example':
                continue
            self.assertEqual((self.root / relative).read_bytes(), content)
        for name in bundles.SKILLS:
            self.assertFalse((self.root / 'skills' / name / 'example').exists())
        self.assertEqual(bundles.bundle(self.root, check=True), [])
        self.assertEqual(bundles.bundle(self.root), [])

    def test_empty_retired_directory_is_stale(self):
        bundles.bundle(self.root)
        retired = self.root / 'skills' / bundles.SKILLS[0] / 'example'
        (retired / 'schemas').mkdir(parents=True)
        self.assertTrue(bundles.bundle(self.root, check=True))
        self.assertTrue(retired.is_dir())
        bundles.bundle(self.root)
        self.assertFalse(retired.exists())

    def test_retired_symlink_is_rejected_without_touching_root_example(self):
        shutil.copytree(ROOT / 'example', self.root / 'example')
        retired = self.root / 'skills' / bundles.SKILLS[0] / 'example'
        retired.symlink_to(self.root / 'example', target_is_directory=True)
        with self.assertRaises(ValueError):
            bundles.bundle(self.root)
        self.assertTrue((self.root / 'example/behavior.md').is_file())

    def test_symlink_destination_is_rejected_before_writing(self):
        outside = self.root / "outside"
        outside.mkdir()
        (outside / 'sentinel').write_text('keep')
        skill = self.root / 'skills' / 'specs'
        (skill / 'guides').symlink_to(outside, target_is_directory=True)
        with self.assertRaises(ValueError):
            bundles.bundle(self.root)
        self.assertEqual((outside / 'sentinel').read_text(), 'keep')
        self.assertTrue((skill / 'guides').is_symlink())
        self.assertFalse((skill / 'LICENSE').exists())

    def test_each_skill_is_self_contained_after_isolated_copy(self):
        bundles.bundle(self.root)
        for name in bundles.SKILLS:
            with self.subTest(skill=name), tempfile.TemporaryDirectory() as isolated:
                skill = (Path(isolated) / name).resolve()
                shutil.copytree(self.root / "skills" / name, skill)
                self.assertFalse((skill / 'example').exists())
                self.assertEqual((skill / 'LICENSE').read_bytes(), (ROOT / 'LICENSE').read_bytes())
                # Canonical repo directories and sibling skills are absent here.
                for path in skill.rglob('*.md'):
                    self.assert_local_links(path, skill)
                content = (skill / 'SKILL.md').read_text()
                self.assertTrue(content.startswith('---\n'))
                metadata = content.split('---', 2)[1]
                self.assertIn(f'\nname: {name}\n', metadata)
                self.assertRegex(metadata, r'\ndescription: .+')


if __name__ == '__main__':
    unittest.main()
