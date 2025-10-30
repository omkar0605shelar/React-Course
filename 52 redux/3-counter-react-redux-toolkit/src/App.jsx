import Header from "./components/Header";
import Container from "./components/Container";
import DisplayCounter from "./components/DisplayCounter";
import Controls from "./components/Controls";
import 'bootstrap/dist/css/bootstrap.min.css';
import PrivacyMessage from "./components/PrivacyMessage";
import { useSelector } from "react-redux";

const App = () => {
  const {privacy} = useSelector((store) => store.privacy);

  return (
    <center className="px-4 py-5 my-5 text-center">
      <Container>
        <Header />
        <div className="col-lg-6 mx-auto">
          {privacy ? <PrivacyMessage /> : <DisplayCounter />}
          <Controls />
        </div>
      </Container>
    </center>
  );
};

export default App;