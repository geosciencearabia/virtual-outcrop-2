# Geoscience Arabia, design prototype: source

One page, `index.html`, built from the files in this folder. It shows how the app should look and work on desktop and phone. It is not the app: pictures are flat (they move and zoom, they do not turn) and nothing is saved when the page is refreshed.

## Files

| File | Holds |
| --- | --- |
| `page.html` | the parts of every screen |
| `styles.css` | design tokens first, then one block per component, then the phone rules (below 768 px) |
| `app.js` | sample data, then state, navigation, map and picture, forms, Field Library |
| `icons.svg`, `fonts/`, `pictures/` | what `build.py` puts into the page |
| `checks/` | tests |

## Build and test

```
python3 build.py             # writes ../index.html
cd checks
npm install                  # once: jsdom, @takumi-rs/core
npm test                     # controls, gestures and the repairs of 2 January 2027
node shots.mjs dr-locations  # one state of the page
node rt.mjs dr-locations     # draws it to work/out/
```

The tests run the page's own script in jsdom. `rt.mjs` draws with a layout renderer, not with a browser. Test in Chrome, Safari and Firefox and on a phone as well.

## Drawn only: the app has to connect these

In the code each one carries `data-todo`, with what it should do.

| Where | Control |
| --- | --- |
| Top bar, phone menu | Alerts, Messages, account (photo) |
| Maps | +, My location, Place name language on desktop, dots of places without a screen here |
| Al Ahsa location | View on Al Ahsa 2 to 4, View more |
| Stop, Settings | Set hotspots, Set north, Calibrate scale |
| Stop, Annotations | Dammam Dome view, Weathered rubble, Rus outcrop ledge (only their titles are known); the second point of Rus Formation; the reference Weijermars 1999 |
| Stop, Comments | comment alerts, report |
| Stop, Media | opening an image or a document; Record video, Talk |
| Stop info | choosing a version |
| Add a version | the panorama, the date picker, Upload |
| New annotation, Add media | Private or Public |
| Field Library | stops of every record but KFUPM Jabal; Map of Nabkha (its point is not certain) |
| Footer | Feedback, Terms |

## Not known, so left out

- Rus Formation: creator, import date, version and image size. Al Ahsa: import date, version and image size. They show as a dash.
- Rus Formation: the rock behind the open annotation was hidden in the screenshot. In `pictures/rus-formation-wide.jpg` it is filled with copies of the rock beside it. Do not read geology there until the picture is replaced.
- Yaw, pitch, FOV and the compass show the view of the screenshot. They do not follow the picture, because it is flat.
- The names in the older collections of bookmarks.
- The location page of KFUPM Jabal. So KFUPM Jabal is not in the Locations list and its dot opens Reference location: Rus Formation opens from the Field Library only.
- In the app a search in the Field Library lists its results in rows with Open. Here it only shortens the list of records.

The list of map points and records in `app.js` was matched by latitude and longitude, read from the cities on the map.
