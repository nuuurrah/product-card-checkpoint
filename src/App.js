import { Card, Badge, Button } from "react-bootstrap";
import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";
import "./App.css";

// Put your first name here. Leave it as "" to see "Hello, there!"
const firstName = "NUR ARGATA";

function App() {
  return (
    <main className="app">
      <Card className="product-card">
        <div className="image-wrap">
          <Image />
          <Badge bg="warning" text="dark" className="new-badge">
            New
          </Badge>
        </div>
        <Card.Body>
          <Card.Title as="div">
            <Name />
          </Card.Title>
          <Card.Subtitle as="div">
            <Price />
          </Card.Subtitle>
          <Card.Text as="div">
            <Description />
          </Card.Text>
          <Button className="buy-btn">Add to cart</Button>
        </Card.Body>
      </Card>

      <section className="greeting">
        <p>{firstName ? `Hello, ${firstName}!` : "Hello, there!"}</p>
        {firstName && (
          <img
            className="greeting-image"
            src="/wave.svg"
            alt={`A wave for ${firstName}`}
          />
        )}
      </section>
    </main>
  );
}

export default App;
