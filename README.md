# Rotary Telephone Website

This project shows a rotary phone photo, lets you dial by clicking the actual wheel positions, and includes a `Call` button that hands the finished number off to the device's own calling app.

## Run it

Open `index.html` directly in a browser, or serve the folder with any static server.

## What the call button does

Pressing `Call` opens:

```txt
tel:15551234567
```

That hands the number off to the system calling flow on the current device.

## Important note

This does not place the call inside the website itself. It tells the browser to open the device's own phone calling flow. What happens next depends on the platform:

- On phones, this usually opens the native phone dialer.
- On some desktops, this may hand off to a connected phone or open the system calling app.
