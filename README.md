***
# :baby_chick: :bird: :owl:
# Bird Dex
# :eagle: :duck: :turkey:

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
        bird_id INTEGER REFERENCES birds(id) NOT NULL,
        user_id INTEGER REFERENCES users(id) NOT NULL
    )
```

***

***

## Local API Descriptions:

[Top](#index)

### User interactions

### Authentication:


| Action            | Method | URL          |
| ----------------- | :----: | ------------ |
| Create User       |  POST  | `/api/users` |
| Login             |  POST  | `/token`     |
| Check User Status |  GET   | `/token`     |
| Logout            | DELETE | `/token`     |

##### Create User:

###### Example Request:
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
###### Example Response:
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

##### User Login:
###### Example Request:
```
URL: /token
Method: POST
Content-Type: application/x-www-form-urlencoded
```
```
email=string&password=string
```
###### Example Response:
```json
{
  "access_token": "string",
  "token_type": "Bearer"
}
```

#### User Interactions Diagram:
![Birddex Users Diagram](docs/birddex-user-diagram.png)

##### Check User Status:
###### Example Request:
```
URL: /token
Method: GET
```
###### Example Response:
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

###### Example Request:
```
URL: /token
Method: DELETE
```
###### Example Response:
```
true
```

***

### Birds Actions

| Action      | Method | URL               |
| ----------- | :----: | ----------------- |
| Create Bird |  POST  | `/api/birds`      |
| List Birds  |  GET   | `/api/birds`      |
| Get Bird    |  GET   | `/api/birds/{id}` |
| Update Bird |  PUT   | `/api/birds/{id}` |
| Delete Bird | DELETE | `/api/birds/{id}` |

##### Create Bird:

###### Example Request:
```
URL: /api/birds/
Method: POST
```
```json
{
  "common_name": "string",
  "sci_name": "string",
  "conservation_status": "string",
  "image": "string"
}
```
###### Example Response:
```json
{
  "id": 0,
  "common_name": "string",
  "sci_name": "string",
  "conservation_status": "string",
  "image": "string"
}
```

##### List Birds:

To receive information about a specific bird, supply `common_name` or `sci_name`.  Otherwise, all birds are returned.

###### Example Request:
```
URL: /api/birds/
Method: GET
```
```json
{
  "common_name": "string",
  "sci_name": "string"
}
```
###### Example Response:
```json
[
  {
    "id": 0,
    "common_name": "string",
    "sci_name": "string",
    "conservation_status": "string",
    "image": "string"
  }
]
```

***

### Sightings Actions

| Action           | Method | URL                                   |
| ---------------- | :----: | ------------------------------------- |
| Create Sighting  |  POST  | `/api/users/{user_id}/sightings`      |
| List Sightings   |  GET   | `/api/users/{user_id}/sightings`      |
| Show Sighting    |  GET   | `/api/users/{user_id}/sightings/{id}` |
| Update Sightings |  PUT   | `/api/users/{user_id}/sightings/{id}` |
| Delete Sighting  | DELETE | `/api/users/{user_id}/sightings/{id}` |

##### Create sighting:

```
URL: /api/users/{user_id}/sightings/
Method: POST
```
```json
{
  "date": "2024-01-25",
  "location": "string",
  "image": "string",
  "bird_id": 0
}
```
###### Example Response

```json
{
  "id": 0,
  "date": "2024-01-25",
  "location": "string",
  "lat": 0,
  "lng": 0,
  "image": "string",
  "user": {
    "id": 0,
    "email": "string",
    "first_name": "string",
    "last_name": "string",
    "location": "string",
    "lat": 0,
    "lng": 0
  },
  "bird": {
    "id": 0,
    "common_name": "string",
    "sci_name": "string",
    "conservation_status": "string",
    "image": "string"
  }
}
```

##### List Sightings By User:

To receive only Sightings of a specific bird, supply `common_name`.  Otherwise, all Sightings for User are returned.

```
URL: /api/users/{user_id}/sightings/
Method: GET
```
```json
{
    "common_name": "string",
}
```
###### Example Response
```json
[
  {
    "id": 0,
    "date": "2024-01-25",
    "location": "string",
    "lat": 0,
    "lng": 0,
    "image": "string",
    "user": {
      "id": 0,
      "email": "string",
      "first_name": "string",
      "last_name": "string",
      "location": "string",
      "lat": 0,
      "lng": 0
    },
    "bird": {
      "id": 0,
      "common_name": "string",
      "sci_name": "string",
      "conservation_status": "string",
      "image": "string"
    }
  }
]
```

##### Get Sighting Details:

```
URL: /api/users/{user_id}/sightings/{id}/
Method: GET
```

###### Example Response

```json
[
  {
    "id": 0,
    "date": "2024-01-25",
    "location": "string",
    "lat": 0,
    "lng": 0,
    "image": "string",
    "user": {
      "id": 0,
      "email": "string",
      "first_name": "string",
      "last_name": "string",
      "location": "string",
      "lat": 0,
      "lng": 0
    },
    "bird": {
      "id": 0,
      "common_name": "string",
      "sci_name": "string",
      "conservation_status": "string",
      "image": "string"
    }
  }
]
```

##### Update sighting:

###### Example Request
```
URL: /api/users/{user_id}/sightings/{id}/
Method: PUT
```
```json
{
  "date": "2024-01-25",
  "location": "string",
  "image": "string",
  "bird_id": 0
}
```

###### Example Response
```json
{
  "id": 0,
  "date": "2024-01-25",
  "location": "string",
  "lat": 0,
  "lng": 0,
  "image": "string",
  "user": {
    "id": 0,
    "email": "string",
    "first_name": "string",
    "last_name": "string",
    "location": "string",
    "lat": 0,
    "lng": 0
  },
  "bird": {
    "id": 0,
    "common_name": "string",
    "sci_name": "string",
    "conservation_status": "string",
    "image": "string"
  }
}
```

##### Delete sighting:

To delete a sighting for a user ...

```
URL: /api/users/{user_id}/sightings/{id}/
Method: DELETE
```

###### Example Response

```
true
```
***

***

## Third-Party API's

[Top](#index)

***

### eBirds

Used to get recent user-submitted bird sightings in the region or by User's latitude and longitude.

`Recent observations in a region (eg. region_code: "US")`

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

`Recent nearby observations`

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

Queried on a poller to build local ```Birds``` table.  Used to provide bird information: an image url, scientific name, common name, and conservation status.  The poller will only query for results where ```hasImg``` is ```true```.  ```pageSize``` is limited to 100.

The function `get_birds(pageNum=1, pageSize=100)` can be called from the module `acl.nuthatch` and takes optional arguments for page number, and page size. It returns a list of BirdIn objects.

The poller.py polls bird data from the nuthatch api every 60 minutes. It will automatically retrieve an initial instance of bird data by calling the get_bird_data function. The poller will poll a maximum of 3 pages of bird data (each consisting of 100 birds) and will reset to 1 after 3 pages.

| Action     | Method | URL                                          |
| ---------- | :----: | -------------------------------------------- |
| List Birds |  GET   | `https://nuthatch.lastelm.software/v2/birds` |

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
      "region": ["North America"],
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
      "region": ["North America"],
      "family": "Anatidae",
      "order": "Anseriformes",
      "status": "Low Concern"
    }
  ]
}
```

***

### Google Geocoding

| Action      | Method | URL                                                 |
| ----------- | :----: | --------------------------------------------------- |
| Get Geocode |  GET   | `https://maps.googleapis.com/maps/api/geocode/json` |

```
URL: https://maps.googleapis.com/maps/api/geocode/json/
Method: GET
Header:
  "address": string
  "api-key": {key}
```

###### Example Query Parameters:

```json

```

###### Example Response:

```json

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
