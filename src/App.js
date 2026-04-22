import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Card from 'react-bootstrap/Card';
import Name from './Components/Name';
import Description from './Components/Description';
import Price from './Components/Price';
import Image from './Components/Image';


function App() {
  var name="zahraa";
  return (
    <div className="App">
      <Card style={{ width: '18rem' }}>
        <Image />
        <Card.Body>
          <Card.Title><Name /></Card.Title>
          <Card.Text>
          <Description />
          <Price />
          </Card.Text>
        </Card.Body>
      </Card>
      {name?<h1>Helloo {name}</h1>:<h1>Helloo Guest!</h1>}

      {name ? <img src="https://c02.purpledshub.com/uploads/sites/40/2023/08/JI230816Cosmos220-6d9254f-edited-scaled.jpg?w=1200" />:null}
    </div>
  );
}

export default App;
