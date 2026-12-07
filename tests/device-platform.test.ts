import assert from "node:assert/strict";
import test from "node:test";

import { detectDevicePlatform } from "../lib/device-platform";

const UA = {
  windows:
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36",
  mac: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36",
  ipadDesktopUA:
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15",
  iphone:
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
  android:
    "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36",
  linux:
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36",
  other: "curl/8.13.0",
};

test("detectDevicePlatform recognises desktop platforms", () => {
  assert.equal(detectDevicePlatform(UA.windows, 0), "windows");
  assert.equal(detectDevicePlatform(UA.mac, 0), "mac");
  assert.equal(detectDevicePlatform(UA.linux, 0), "linux");
});

test("detectDevicePlatform treats an iPad sending a Mac UA as iOS via touch", () => {
  // iPadOS 13+ reports "Macintosh"; only maxTouchPoints reveals the tablet.
  assert.equal(detectDevicePlatform(UA.ipadDesktopUA, 5), "ios");
  // The same UA without touch is a real Mac and must stay a desktop.
  assert.equal(detectDevicePlatform(UA.ipadDesktopUA, 0), "mac");
});

test("detectDevicePlatform recognises phones so checkout can be withheld", () => {
  assert.equal(detectDevicePlatform(UA.iphone, 5), "ios");
  assert.equal(detectDevicePlatform(UA.android, 5), "android");
});

test("detectDevicePlatform falls back to other for unknown agents", () => {
  assert.equal(detectDevicePlatform(UA.other, 0), "other");
});
