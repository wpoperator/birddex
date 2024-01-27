import unittest
from unittest.mock import patch, Mock
from acl.ebirds import get_obs
from models import Observation
import os


class TestGetObs(unittest.TestCase):
    @patch("requests.get")
    def test_get_obs(self, mock_get):
        # Arrange
        mock_response = Mock()
        expected_result = [
            Observation(
                common_name="American Robin",
                sci_name="Turdus migratorius",
                location="Miami, FL",
                image=None,
            ),
            Observation(
                common_name="American Robin",
                sci_name="Turdus migratorius",
                location="Miami, FL",
                image=None,
            ),
            Observation(
                common_name="American Robin",
                sci_name="Turdus migratorius",
                location="Miami, FL",
                image=None,
            ),
        ]  # Fill this with the expected result
        mock_response.json.return_value = [
            {
                "common_name": "American Robin",
                "sci_name": "Turdus migratorius",
                "location": "Miami, FL",
                "image": None,
            },
            {
                'common_name': "American Robin",
                'sci_name': "Turdus migratorius",
                'location': "Miami, FL",
                'image': None,
            },
            {
                'common_name': "American Robin",
                'sci_name': "Turdus migratorius",
                'location': "Miami, FL",
                'image': None,
            },
        ]
        mock_get.return_value = mock_response

        # Act
        result = get_obs((1.0, 1.0))  # Call the function with a sample lat_lng

        # Assert
        mock_get.assert_called_once_with(
            "https://api.ebird.org/v2/data/obs/geo/recent",
            headers={"X-eBirdApiToken": os.environ.get("EBIRDS_API_KEY")},
            params={"lat": 1.0, "lng": 1.0, "maxResults": 100},
        )
        self.assertEqual(result, expected_result)


# if __name__ == "__main__":
#     unittest.main()
