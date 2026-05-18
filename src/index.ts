/**
 * @amlplugins/google-maps
 *
 * Thin namespaced re-export of the native @googlemaps/google-maps-services-js SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Maps Web Services (Places, Geocoding, Directions, Routes, Elevation, Time Zone, Roads, Static, Street View).
 */

import * as _sdk from "@googlemaps/google-maps-services-js";
export * from "@googlemaps/google-maps-services-js";
export { _sdk as sdk };
export default _sdk;
