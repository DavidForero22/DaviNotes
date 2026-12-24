/**
 * Every third party library file this site serves to its live examples, so they load nothing from
 * another domain: the address under `/vendor/` and the file of the installed package it comes from
 * (its version is the one in `package-lock.json`). To add a library, or an addon that an example
 * imports, add its files here.
 */
export const VENDOR_FILES: Record<string, string> = {
	"three/three.module.js": "three/build/three.module.js",
	"three/three.core.js": "three/build/three.core.js",
	"three/addons/controls/OrbitControls.js": "three/examples/jsm/controls/OrbitControls.js",
	"three/addons/environments/RoomEnvironment.js": "three/examples/jsm/environments/RoomEnvironment.js",
	"bootstrap/bootstrap.min.css": "bootstrap/dist/css/bootstrap.min.css",
	"bootstrap/bootstrap.bundle.min.js": "bootstrap/dist/js/bootstrap.bundle.min.js",
};
