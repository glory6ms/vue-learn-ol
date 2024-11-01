<template>
  <dv-full-screen-container>
    <section class="app-main">
      <transition name="fade-transform" mode="out-in">
        <keep-alive :include="cachedViews">
          <div>
            <ol-map-active v-show="isShow" ref="myMap" />
            <!--          <ol-map-active ref="myMap" />-->
            <router-view :key="key" :map="map" :show="isShow" @changeComponent1Data="component1DataChange" />
          </div>
        </keep-alive>
      </transition>
    </section>
</dv-full-screen-container>
</template>

<script>
import OlMapActive from '@/components/OlMap/OlMap'
export default {
  name: 'AppMain',
  components: { OlMapActive },
  data() {
    return {
      map: '',
      isShow: true
    }
  },
  computed: {
    cachedViews() {
      return this.$store.state.tagsView.cachedViews
    },
    key() {
      return this.$route.path
    }
    // isShow() {
    //   return !(this.$route.path === '/task/taskList' || this.$route.path === '/excel/index' || this.$route.path === '/flow_result' || this.$route.path === '/active/active_result')
    // }
  },
  mounted() {
    this.map = this.$refs.myMap.map
  },
  methods: {
    component1DataChange(show) {
      this.isShow = show
    },
    s1() {
      this.isShow = true
    },
    s2() {
      this.isShow = false
    }
  }
}
</script>

<style lang="scss" scoped>
.app-main {
  /* 50= navbar  50  */
  min-height: 93%;
  width: 100%;
  position: relative;
  overflow: hidden;
}

.fixed-header+.app-main {
  padding-top: 50px;
}

.hasTagsView {
  .app-main {
    /* 84 = navbar + tags-view = 50 + 34 */
    min-height: calc(100vh - 84px);
  }

  .fixed-header+.app-main {
    padding-top: 84px;
  }
}
</style>

<style lang="scss">
// fix css style bug in open el-dialog
.el-popup-parent--hidden {
  .fixed-header {
    padding-right: 15px;
  }
}
</style>
