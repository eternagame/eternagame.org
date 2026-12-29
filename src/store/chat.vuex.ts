import { createModule } from 'vuex-class-component';

const VuexModule = createModule({
    strict: false
});

export default function createChatStore() {
    class ChatStore extends VuexModule {
        public showChat: boolean = false;
        
    }
    return ChatStore;
}
