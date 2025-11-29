<template>
  <footer class="py-3 footer">
    <div class="container-fluid">
      <div class="row align-items-center justify-content-lg-between">
        <div class="mb-4 col-lg-6 mb-lg-0">
          <div
            class="text-sm text-center copyright text-muted"
            :class="this.$store.state.isRTL ? 'text-lg-end' : 'text-lg-start'"
          >
            ©
            {{ new Date().getFullYear() }}, Powered
            <i class="fa fa-heart"></i> by
            <a
              href="https://letoy.tech"
              class="font-weight-bold"
              target="_blank"
              >Letoy Tech (Macau)</a
            >
          </div>
        </div>
        <div class="col-lg-6">
          <ul
            class="nav nav-footer justify-content-center justify-content-lg-end"
          >
            <li class="nav-item">
              <a
                href="https://letoy.tech"
                class="nav-link text-muted"
                target="_blank"
                >Letoy Tech</a
              >
            </li>
            <li class="nav-item">
              <a
                href="https://letoy.tech/pricing.html"
                class="nav-link text-muted"
                target="_blank"
                >Products</a
              >
            </li>
            <li class="nav-item">
              <a
                href="https://letoy.tech/privacy-policy.html"
                class="nav-link pe-0 text-muted"
                target="_blank"
                >License</a
              >
            </li>
          </ul>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: "AppFooter",
};
</script>
