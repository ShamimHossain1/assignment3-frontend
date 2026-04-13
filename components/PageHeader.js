import { Container, Row, Col } from 'react-bootstrap';

const PageHeader = ({ text, subtext }) => {
  return (
    <Container className="my-4">
      <Row>
        <Col>
          <h1 className="display-4">{text}</h1>
          {subtext && <p className="lead text-muted">{subtext}</p>}
        </Col>
      </Row>
    </Container>
  );
};

export default PageHeader;
