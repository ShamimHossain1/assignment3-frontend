import { useAtom } from "jotai";
import { favouritesAtom } from "../store";
import { Container, Row, Col, Alert } from "react-bootstrap";
import MainNav from "../components/MainNav";
import PageHeader from "../components/PageHeader";
import BookCard from "../components/BookCard";

const Favourites = () => {
  const [favouritesList] = useAtom(favouritesAtom);

  if (!favouritesList) return null;

  return (
    <>
      <MainNav />
      {favouritesList.length > 0 ? (
        <>
          <PageHeader
            text="Favourites"
            subtext={`Your favourite books (${favouritesList.length} books)`}
          />
          <Container>
            <Row className="gy-4">
              {favouritesList.map((workId) => (
                <Col lg={3} md={6} key={workId}>
                  <BookCard workId={workId} />
                </Col>
              ))}
            </Row>
          </Container>
        </>
      ) : (
        <PageHeader
          text="Nothing Here"
          subtext="Add some books to your favourites to see them here"
        />
      )}
    </>
  );
};

export default Favourites;
