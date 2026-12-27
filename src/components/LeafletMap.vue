<template>
  <l-map
    ref="map"
    v-model:zoom="mapZoom"
    :center="mapCenter"
    :use-global-leaflet="false"
    @ready="initMap"
  >
    <l-tile-layer
      :url="tiles"
      layer-type="base"
      name="OpenStreetMap"
      :attribution="attribution"
    />
    <l-marker
      v-for="location in locations"
      :key="getLocationOSMUniqueId(location)"
      :lat-lng="getLocationOSMLatLng(location)"
    >
      <l-popup>
        <v-card>
          <v-card-title>
            {{ getLocationTitle(location, true, false, false) }}
          </v-card-title>
          <v-card-subtitle>
            {{ getLocationTitle(location, false, true, true) }}<br />
          </v-card-subtitle>
          <v-card-text>
            <v-chip label size="small" density="comfortable">
              {{ getLocationOSMTag(location) }}
            </v-chip>
          </v-card-text>
          <v-card-actions v-if="showActions">
            <v-spacer v-if="$vuetify.display.smAndUp" />
            <v-btn
              class="float-right"
              color="primary"
              variant="flat"
              :block="!$vuetify.display.smAndUp"
              @click="locationSelected(location)"
            >
              {{ $t("Common.Select") }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </l-popup>
    </l-marker>
  </l-map>
</template>

<script>
import "leaflet/dist/leaflet.css";
import { LMap, LTileLayer, LMarker, LPopup } from "@vue-leaflet/vue-leaflet";
import { useTheme } from "vuetify";
import geo_utils from "../utils/geo.js";

const OSM_TILE_URL = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
const DARK_TILE_URL =
  "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png";
const OSM_ATTRIBUTION =
  '&copy; <a target="_blank" rel="noopener noreferrer" href="http://osm.org/copyright">OpenStreetMap</a> contributors';
const DARK_ATTRIBUTION = `${OSM_ATTRIBUTION}, &copy; <a href="https://carto.com/attributions">CARTO</a>`;

export default {
  components: {
    LMap,
    LTileLayer,
    LMarker,
    LPopup,
  },
  props: {
    locations: {
      type: Array,
      required: true,
    },
    showActions: {
      type: Boolean,
      default: false,
    },
  },
  emits: ["locationSelected"],
  data() {
    return {
      map: null,
      mapZoom: 5,
      mapCenter: [45, 5],
      mapBounds: null,
      theme: useTheme(),
      tiles: OSM_TILE_URL,
      attribution: OSM_ATTRIBUTION,
    };
  },
  watch: {
    locations: {
      handler() {
        this.updateMapBounds();
      },
      deep: true,
    },
    "theme.global.name.value"() {
      this.updateTiles();
    },
  },
  mounted() {
    this.updateMapBounds();
    this.updateTiles();
  },
  methods: {
    initMap() {
      this.map = this.$refs.map?.leafletObject || null;
      if (this.map && this.mapBounds) {
        this.map.fitBounds(this.mapBounds);
      }
    },
    updateMapBounds() {
      this.mapBounds = this.locations.length
        ? geo_utils.getMapBounds(this.locations)
        : null;
      if (this.map && this.mapBounds) {
        this.map.fitBounds(this.mapBounds);
      }
    },
    updateTiles() {
      if (this.theme.global.name.value === "dark") {
        this.tiles = DARK_TILE_URL;
        this.attribution = DARK_ATTRIBUTION;
      } else {
        this.tiles = OSM_TILE_URL;
        this.attribution = OSM_ATTRIBUTION;
      }
    },
    getLocationTitle(
      location,
      withName = true,
      withRoad = false,
      withCity = true,
    ) {
      return geo_utils.getLocationOSMTitle(
        location,
        withName,
        withRoad,
        withCity,
      );
    },
    getLocationOSMUniqueId(location) {
      return geo_utils.getLocationOSMUniqueId(location);
    },
    getLocationOSMTag(location) {
      return geo_utils.getLocationOSMTag(location);
    },
    getLocationOSMLatLng(location) {
      return geo_utils.getLocationOSMLatLng(location);
    },
    locationSelected(location) {
      this.$emit("locationSelected", location);
    },
  },
};
</script>

<style>
.leaflet-popup-content {
  margin: 0;
}
.leaflet-popup-content-wrapper {
  padding: 0;
}
</style>
