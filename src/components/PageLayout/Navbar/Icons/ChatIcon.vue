<template>
  <!-- TODO: Consider making this a NavIcon instead for consistent styling and behavior. -->
  <li style="list-style: none;">
    <div
      class="clickable mt-2"
      @click="goToChat()"
      @keypress.enter="goToChat()"
      @keypress.space="goToChat()"
    >
      <img src="@/assets/navbar/Chat.svg" alt="chat" />
      <span class="d-md-none font-weight-bold">
        {{ $t('nav-bar:chat') }}
      </span>
    </div>
  </li>
</template>
<script lang="ts">
  import { Component, Prop, Vue } from 'vue-property-decorator';

  import NavbarIcon from './NavbarIcon.vue';

  @Component({
    components: {
      NavbarIcon,
    },
  })
  export default class ChatIcon extends Vue {
    @Prop({ default: false }) readonly isInSideBar!: boolean;

    goToChat() {
      this.$vxm.chat.showChat = !this.$vxm.chat.showChat;
    }
  }
</script>

<style lang="scss" scoped>
  @import '@/styles/global.scss';

  .clickable {
    cursor: pointer;
  }

  img {
    width: 24px;
    height: 24px;
    margin: 0 10px;
  }

  eterna-chat::part(chat-window) {
    box-shadow: 1px 1px 4px #000;
    border: 2px solid rgba(47,148,209,.6);
  }

  eterna-chat {
    position: fixed;
    top: 0;
    left: 0;
    z-index: 3000;
  }
</style>
