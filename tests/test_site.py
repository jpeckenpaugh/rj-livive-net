from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parent.parent


class TestSite(unittest.TestCase):
    def test_index_html_exists_and_has_title(self):
        index = ROOT / "index.html"
        self.assertTrue(index.is_file(), "index.html must exist")
        content = index.read_text(encoding="utf-8")
        self.assertIn("<!doctype html>", content.lower())
        self.assertIn("<title>Rooftop Rush</title>", content)
        self.assertIn("<canvas", content)

    def test_cname_matches_domain(self):
        cname = ROOT / "CNAME"
        self.assertTrue(cname.is_file(), "CNAME must exist")
        self.assertEqual(cname.read_text(encoding="utf-8").strip(), "rj.livive.net")

    def test_config_and_docker_files_exist(self):
        self.assertTrue((ROOT / "config" / "default.toml").is_file())
        self.assertTrue((ROOT / "docker" / "Dockerfile").is_file())
        self.assertTrue((ROOT / "docker" / "compose.yaml").is_file())


if __name__ == "__main__":
    unittest.main()
