import { trackTyping, getTypingData } from "./typingTracker";
import { trackMouse, getMouseData } from "./mouseTracker";
import axios from "axios";

const BehaviorCollector = {
  start() {
    document.addEventListener("keydown", trackTyping);
    document.addEventListener("mousemove", trackMouse);

    setInterval(async () => {
      const data = {
        typing: getTypingData(),
        mouse: getMouseData()
      };

      await axios.post("http://localhost:5000/api/trust/collect", data, {
        headers: { Authorization: localStorage.getItem("token") }
      });
    }, 5000);
  }
};

export default BehaviorCollector;
