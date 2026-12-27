<template>
  <div id="vega-lite-chart" ref="chart" style="width: 100%" />
</template>

<script>
import embed from "vega-embed";
import { useTheme } from "vuetify";

export default {
  props: {
    priceList: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      theme: useTheme(),
      vegaView: null,
      drawRequestId: 0,
    };
  },
  computed: {
    chartMarkType() {
      return this.priceList.length > 1 ? "line" : "point";
    },
  },
  watch: {
    priceList: {
      handler() {
        this.drawChart();
      },
      deep: true,
    },
    "theme.global.name.value"() {
      this.drawChart();
    },
  },
  mounted() {
    this.drawChart();
  },
  unmounted() {
    this.drawRequestId += 1;
    this.finalizeView();
  },
  methods: {
    finalizeView() {
      if (this.vegaView) {
        this.vegaView.finalize();
        this.vegaView = null;
      }
    },
    drawChart() {
      if (!this.$refs.chart) return;
      this.finalizeView();
      const requestId = ++this.drawRequestId;
      var vlSpec = {
        $schema: "https://vega.github.io/schema/vega-lite/v5.json",
        description: "A simple bar chart with embedded data.",
        width: "container",
        autosize: { type: "fit", resize: true },
        data: {
          values: this.priceList,
        },
        mark: {
          type: this.chartMarkType,
          point: true,
          tooltip: true,
        },
        encoding: {
          x: {
            timeUnit: "yearmonthdate",
            field: "date",
            type: "temporal",
            axis: { title: this.$t("Common.Date") },
          },
          // y: {field: 'price', type: 'quantitative'}
          y: {
            aggregate: "mean",
            field: "price",
            type: "quantitative",
            axis: { title: this.$t("Common.Price") },
          },
        },
      };
      embed(this.$refs.chart, vlSpec, {
        actions: false,
        theme: this.theme.global.name.value,
      })
        .then((result) => {
          if (requestId !== this.drawRequestId) {
            result?.view?.finalize();
            return;
          }
          this.vegaView = result?.view || null;
        })
        .catch((error) => {
          console.error(error);
        });
    },
  },
};
</script>
