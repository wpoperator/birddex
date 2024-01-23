***
# :baby_chick: :bird: :rooster: :parrot: :owl: :swan: :eagle: :duck: :turkey:
# Bird Dex
# :dove: :peacock: :penguin: :chicken: :poultry_leg: :feather: :dodo:

## Team:

- **Robert Anderson - Team Lead - Point of contact for Galvanize staff, Tracker Admin**
- **Brian Stormes - Design Lead - Theming + GHI Design, Approves styles used by the team**
- **Denny Bucklin - Backend Lead - Developing API+Model Architecture, verifies SOP's before team pushes**
- **Phil Bunker - Docs Lead - Establish Docs formatting SOP, approve Docs from team**

***
### Index
[Getting Started](#getting-started-hatching_chick)
[Design](#design)
[Database Schemas](#database-schemas)
[Local API Descriptions](#local-api-descriptions)
[Third-Party API's](#third-party-apis)

***
***
## Getting Started :hatching_chick:
[Top](#index)

**Make sure you have Docker, Git, and Node.js 18.2 or above**

<!-- TODO: Incomplete -->

1. Fork this repository
2. Clone the forked repository onto your local computer:

```
git clone https://gitlab.com/canarydevs/birddex.git
```

3. Build and run the project using Docker with these commands:

```
docker volume create beta-data
docker-compose build
docker-compose up
```

- After running these commands, make sure all of your Docker containers are running
- View the project in the browser: http://localhost:5173/

***
***

## Design
[Top](#index)

***
### Description

This bird watching app comprises three main pages:

The landing page serves as a gateway for users to sign up or sign in and a carousel of birds found on the Nuthatch API along with species information.

Once logged in, the dashboard features two carousels – one showcasing birds known to the Nuthatch API, and the other displaying birds with local sightings. The dashboard also includes a list of all bird sightings made by the user.

The "All Birds" page presents a grid of all bird species within the app, visually highlighting those observed. Users can access a list of their observations by selecting a specific bird. A "Add Sighting" button is available on each image to allow the User to record a sighting via a popup modal. When adding a sighting, users have the option to indicate the location and provide an image.

With a focus on simplicity, the app aims to enhance your bird watching experience by efficiently organizing sightings and providing valuable species information.

***
### Front End Wireframe
![Front End Wireframe](docs/Wireframe.png)

***
### Project Diagram
![Project Diagram](docs/Project-Diagram.png)

***
### Entity Relationship Diagram
![Entity Relationship Diagram](docs/Entity-Relationship-Diagram.png)

***
### Definition of Terms

#### User
Stored as a record in the `users` table. User is expected to use their email address as their login name, which has a Unique constraint to prevent duplicate usernames. First name, last name and location are recorded on user sign up. Geocoding is performed on user creation to record latitude and longitude for the user for the "Nearby Sightings" feature utilizing the eBirds API.

#### Bird
Each bird is a record in the `birds` table, pulled via a poller from the Nuthatch API. Each record includes: common name, scientific name, and conservation status.

#### Sighting
A sighting is a recorded observation of a bird, with details such as date, location, and bird type, referencing the `birds` table for additional information. A user may have many sightings, and a bird may have many sightings.

#### Image
Images are stored as records in the `images` table. An image can reference either a bird from the `birds` table (Nuthatch) or a recorded sighting via the `sightings` table. A sighting may have many images, and a bird may have many images.

***
***

## Database Schemas
[Top](#index)

###### Users
```
    CREATE TABLE users (
        id SERIAL PRIMARY KEY NOT NULL,
        email VARCHAR(100) NOT NULL UNIQUE,
        hash_password VARCHAR(100) NOT NULL,
        first_name VARCHAR(100) NOT NULL,
        last_name VARCHAR(100) NOT NULL,
        location VARCHAR(100) NOT NULL,
        lat FLOAT NOT NULL,
        lng FLOAT NOT NULL
    )
```
###### Images
```
    CREATE TABLE images (
        id SERIAL PRIMARY KEY NOT NULL,
        image VARCHAR(300),
        bird INTEGER REFERENCES birds(id) NOT NULL,
        sighting INTEGER REFERENCES sightings(id) NOT NULL
    )
```
###### Birds
```
    CREATE TABLE birds (
        id SERIAL PRIMARY KEY NOT NULL,
        common_name VARCHAR(100) UNIQUE NOT NULL,
        sci_name VARCHAR(100) NOT NULL,
        conservation_status VARCHAR(100) NOT NULL
    )
```
###### Sightings
```
    CREATE TABLE sightings (
        id SERIAL PRIMARY KEY NOT NULL,
        date DATE NOT NULL,
        lat FLOAT NOT NULL,
        lng FLOAT NOT NULL,
        bird INTEGER REFERENCES birds(id) NOT NULL,
        user_id INTEGER REFERENCES users(id) NOT NULL
    )
```

***
***

## Local API Descriptions:
[Top](#index)

### User interactions:

### Authentication:

Birddex uses a PostgreSQL relational database. The backend communicates with the database through a pscyopg connection.

| Action                         | Method | URL                                            |
| -                              | :-:    | -                                              |
| Create User                    | POST   | `/api/users`                                   |
| Login                          | POST   | `/token`                                       |
| Check User Status              | GET    | `/token`                                       |
| Logout                         | DELETE | `/token`                                       |

##### Create User:

To create a user ...

```
URL: /api/users/
Method: POST
```
```json
{
  "email": "string",
  "password": "string",
  "first_name": "string",
  "last_name": "string",
  "location": "string"
}
```
```json
{
  "access_token": "string",
  "token_type": "Bearer",
  "user": {
    "id": 0,
    "email": "string",
    "first_name": "string",
    "last_name": "string",
    "location": "string",
    "lat": 0,
    "lng": 0
  }
}
```

#### User Interactions Diagram

![Birddex Users Diagram](docs\birddex-user-diagram.png)

#### Check user status

```
URL: /token
Method: POST
```
```json
{
  "email": "string",
  "password": "string"
}
```
###### Example Response
```json
{
  "access_token": "string",
  "token_type": "Bearer"
}
```
##### Check User Status:

To check a User status ...

```
URL: /token
Method: GET
```

###### Example Response
Returns null if no user, or:
```json
{
  "access_token": "string",
  "token_type": "Bearer",
  "user": {
    "id": 0,
    "email": "string",
    "first_name": "string",
    "last_name": "string",
    "location": "string",
    "lat": 0,
    "lng": 0
  }
}
```

##### User Logout:

To logout a user ...

```
URL: /token
Method: DELETE
```

###### Example Response
```json
{
  "success": true
}
```

***
### Sightings:

| Action                         | Method | URL                                            |
| -                              | :-:    | -                                              |
| Create Sighting                | POST   | `/api/users/{user_id}/sightings`               |
| List Sightings                 | GET    | `/api/users/{user_id}/sightings`               |
| Show Sighting                  | GET    | `/api/users/{user_id}/sightings/{id}`          |
| Update Sightings               | PUT    | `/api/users/{user_id}/sightings/{id}`          |
| Delete Sighting                | DELETE | `/api/users/{user_id}/sightings/{id}`          |

##### Create sighting:

To create a sighting for a user ...

```
URL: /api/users/{user_id}/sightings/
Method: POST
```

###### Example Response
```json
{
  "success": true
}
```

##### List Sightings:

To list all sightings for a user ...

```
URL: /api/users/{user_id}/sightings/
Method: GET
```

###### Example Response
```json
{
  "sightings": [
    {
      "id": 4,
      "date": "2024-01-12T15:30:00Z",
      "location": "Houston, TX",
      "bird": {
        "common_name": "Black-bellied Whistling-Duck",  // From `birds`
        "sciName": "Dendrocygna autumnalis",
        "images": [                                     // From `images`
          "https://images.unsplash.com/photo-1643650997626-0124dbb98261",
          "https://images.unsplash.com/photo-1644610901347-b05ec91bb9b2",
          "https://images.unsplash.com/photo-1641995171363-9bc67bfb1b7c"
        ]
      }
    }
  ]
}
```

##### Show Sightings:

To show a sighting for a user ...

```
URL: /api/users/{user_id}/sightings/{id}/
Method: GET
```

###### Example Response
```json
{
  "id": int,
  "image": string, // get image from images db
  "date": date,
  "lat": float,
  "lng": float,
  "bird": int,   // birds Foreign Key
  "user_id": int // users Foreign Key
}
```

##### Update sighting:

To update a sighting for a user ...

```
URL: /api/users/{user_id}/sightings/{id}/
Method: PUT
```

###### Example Response
```json
{
  ...
}
```

##### Delete sighting:

To delete a sighting for a user ...

```
URL: /api/users/{user_id}/sightings/{id}/
Method: DELETE
```

###### Example Response
```json
{
  ...
}
```

***

### Birds:

| Action                         | Method | URL                                            |
| -                              | :-:    | -                                              |
| Create Bird                    | POST   | `/api/birds`                                   |
| List Birds                     | GET    | `/api/birds`                                   |
| Get Bird                       | GET    | `/api/birds/{id}`                              |
| Update Bird                    | PUT    | `/api/birds/{id}`                              |
| Delete Bird                    | DELETE | `/api/birds/{id}`                              |

##### Create Bird:

To create a bird ...

```
URL: /api/birds/
Method: POST
```

```json
{
  ...
}
```

##### List Birds:

To list all birds ...

```
URL: /api/birds/
Method: GET
```

```json
{
  ...
}
```

##### Get Bird:

To get bird ...

```
URL: /api/birds/{id}
Method: GET
```

```json
{
  ...
}
```

##### Update Bird:

To update a bird ...

```
URL: /api/birds/{id}/
Method: POST
```

```json
{
  ...
}
```

##### Create Bird:

To create a bird ...

```
URL: /api/birds/{id}/
Method: POST
```

```json
{
  ...
}
```

***
***

## Third-Party API's
[Top](#index)

***

### eBirds

Used to get recent user-submitted bird sightings in the region or by User's latitude and longitude.

```Recent observations in a region (eg. region_code: "US")```
```
URL: https://api.ebird.org/v2/data/obs/{region_code}/recent/
Method: GET
Header: "X-eBirdApiToken": "{key}"
```

```json
{
  "back": 1-30             // default: 14; The number of days back to fetch observations.
  "maxResults" 1-10000     // default: (all); Only fetch this number of observations.
  "r": "any location code" // default: (none); Fetch observations from up to 10 locations.
}
```

```Recent nearby observations```
```
URL: https://api.ebird.org/v2/data/obs/geo/recent/
Method: GET
```

```json
{
  "back": 1-30             // default: 14; The number of days back to fetch observations.
  "dist": 0 - 50           // default: 25; The search radius from the given position, in kilometers.
  "lat": -90 - 90          // Required. Latitude to 2 decimal places.
  "lng": -180 - 180        // Required. Longitude to 2 decimal places.
  "maxResults" 1-10000     // default: (all); Only fetch this number of observations.
  "r": "any location code" // default: (none); Fetch observations from up to 10 locations.
}
```

###### Example Result:
```json
[
  {
    "speciesCode": "domgoo1",
    "comName": "Domestic goose sp. (Domestic type)",
    "sciName": "Anser sp. (Domestic type)",
    "locId": "L99381",
    "locName": "Stewart Park",
    "obsDt": "2017-08-23 08:14",
    "howMany": 2,
    "lat": 42.4613413,
    "lng": -76.5054578,
    "obsValid": true,
    "obsReviewed": false,
    "locationPrivate": false
  },
  {
    "speciesCode": "cangoo",
    "comName": "Canada Goose",
    "sciName": "Branta canadensis",
    "locId": "L1150539",
    "locName": "Hanshaw Rd. fields",
    "obsDt": "2017-08-23 20:05",
    "howMany": 30,
    "lat": 42.4663513,
    "lng": -76.4531064,
    "obsValid": true,
    "obsReviewed": false,
    "locationPrivate": false
  }
]
```
### Nuthatch

Queried on a poller to build local ```Birds``` table.  Used to provide bird information: Scientific name, common name, wingspan, and home region.  Poller will only query for results where ```hasImg``` is ```true```.  ```pageSize``` is limited to 100.

| Action                         | Method | URL                                            |
| -                              | :-:    | -                                              |
| List Birds                     | GET    | `https://nuthatch.lastelm.software/v2/birds`   |

```
URL: https://nuthatch.lastelm.software/v2/birds/
Method: GET
Header:
  "accept": "application/json"
  "API-key": {key}
```

###### Example Query Parameters:
```json
{
  "page": 1,
  "pageSize": 100,
  "hasImg": true,
  "operator": "AND"
}
```

###### Example Response:
```json
{
  "entities": [
    {
      "images": [
        "https://images.unsplash.com/photo-1643650997626-0124dbb98261",
        "https://images.unsplash.com/photo-1644610901347-b05ec91bb9b2",
        "https://images.unsplash.com/photo-1641995171363-9bc67bfb1b7c"
      ],
      "lengthMin": "47",
      "lengthMax": "51",
      "name": "Black-bellied Whistling-Duck",
      "id": 1,
      "sciName": "Dendrocygna autumnalis",
      "region": [
        "North America"
      ],
      "family": "Anatidae",
      "order": "Anseriformes",
      "status": "Low Concern"
    },
    {
      "images": [
        "https://images.unsplash.com/photo-1542252223-c7f5b1142f93",
        "https://images.unsplash.com/photo-1663238039107-87c35fbaee67"
      ],
      "lengthMin": "69",
      "lengthMax": "83",
      "name": "Snow Goose",
      "id": 4,
      "sciName": "Anser caerulescens",
      "region": [
        "North America"
      ],
      "family": "Anatidae",
      "order": "Anseriformes",
      "status": "Low Concern"
    }
  ]
}
```
***
### Google Geocoding
The Google Geocoding is used to take a given string address and return latitude and longitude as a tuple of floats which will then be used to display recent sighting in reference to the users given location.

| Action                         | Method | URL                                                  |
| -                              | :-:    | -                                                    |
| Get Geocode                    | GET    | `https://maps.googleapis.com/maps/api/geocode/json`  |

```
URL: https://maps.googleapis.com/maps/api/geocode/json/
Method: GET
Header:
  "address": "string"
  "api-key": {key}
```

###### Example Query Parameters:
```json
{
  "email": "BL@email.com",
  "password": "Password",
  "first_name": "Bobby",
  "last_name": "Light",
  "location": "California"
}
```

###### Example Response:
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiIzMzhhODI3ZS0yMzU1LTRkZWMtODgxNC0xNDFhODYxNTYzYTMiLCJleHAiOjE3MDYwNDc0NTgsInN1YiI6IkJMQGVtYWlsLmNvbSIsImFjY291bnQiOnsiaWQiOjM5LCJlbWFpbCI6IkJMQGVtYWlsLmNvbSIsImZpcnN0X25hbWUiOiJCb2JieSIsImxhc3RfbmFtZSI6IkxpZ2h0IiwibG9jYXRpb24iOiJDYWxpZm9ybmlhIiwibGF0IjozNi43NzgyNjEsImxuZyI6LTExOS40MTc5MzI0fX0.clGGkMVYrbSXgbax7gJ5SNk-sJSNTfFbY5rdb1AeWOs",
  "token_type": "Bearer",
  "user": {
    "id": 39,
    "email": "BL@email.com",
    "first_name": "Bobby",
    "last_name": "Light",
    "location": "California",
    "lat": 36.778261,
    "lng": -119.4179324
  }
}
```

### (Stretch Goal) Bird Classifier

Used to give bird classification prediction based on user uploaded photo to fascilitate bird selection process when adding a sighting.

```
URL: https://bird-classifier.p.rapidapi.com/BirdClassifier/prediction
Method: POST
Header:
  "Content-Type": "multipart/form-data",
  "x-rapidapi-host": "bird-classifier.p.rapidapi.com"
  "x-rapidapi-key": "{key}"
```
###### Example Query Parameters:
```json
{
  "results": 5,
  "image": "Base64-encoded binary image data"
}
```
###### Example Response:
```json
[
  {
    "scientificName": "Sialia sialis",
    "probability": 0.8156863
  },
  {
    "scientificName": "Sialia mexicana",
    "probability": 0.003921569
  },
  {
    "scientificName": "Haemorhous cassinii",
    "probability": 0
  },
  {
    "scientificName": "Aramus guarauna",
    "probability": 0
  },
  {
    "scientificName": "Rupornis magnirostris",
    "probability": 0
  }
]
```

***
***
