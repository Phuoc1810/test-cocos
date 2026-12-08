import { _decorator, Component, debug, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('my_scripts')
export class my_scripts extends Component {
    start() {
        console.log("my_scripts start");
    }

    update(deltaTime: number) {
        
    }
}


