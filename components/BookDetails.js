import { useState, useEffect } from "react";
import { useAtom } from "jotai";
import { favouritesAtom } from "../store";
import { addToFavourites, removeFromFavourites } from "@/lib/userData";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import Link from "next/link";

const BookDetails = ({ book, workId, showFavouriteBtn = true }) => {
  const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);
  const [showAdded, setShowAdded] = useState(false);

  useEffect(() => {
    setShowAdded(favouritesList?.includes(workId));
  }, [favouritesList]);

  if (!book) {
    return (
      <Container className="my-4">
        <p>No book data available.</p>
      </Container>
    );
  }

  const favouritesClicked = async () => {
    if (showAdded) {
      setFavouritesList(await removeFromFavourites(workId));
    } else {
      setFavouritesList(await addToFavourites(workId));
    }
  };

  const coverId = book.covers?.[0];
  const coverUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`
    : "/placeholder-book.png";

  return (
    <Container className="my-4">
      <Row>
        <Col lg="4" md="6" className="mb-4">
          <img
            src={coverUrl}
            alt={`Cover of ${book.title || "Unknown Book"}`}
            className="img-fluid rounded shadow"
            onError={(e) => {
              e.target.src = "/placeholder-book.png";
            }}
          />
        </Col>
        <Col lg="8" md="6">
          <h2>{book.title || "Unknown Title"}</h2>
          <p className="text-muted">
            by{" "}
            {book.authors?.map((author) => author.name).join(", ") ||
              "Unknown Author"}
          </p>

          {book.first_publish_date && (
            <p>
              <strong>First Published:</strong> {book.first_publish_date}
            </p>
          )}

          {book.description && (
            <div className="mb-3">
              <strong>Description:</strong>
              <p>
                {typeof book.description === "string"
                  ? book.description
                  : book.description?.value || "No description available"}
              </p>
            </div>
          )}

          {book.subjects && book.subjects.length > 0 && (
            <div className="mb-3">
              <strong>Subjects:</strong>
              <p>{book.subjects.slice(0, 5).join(", ")}</p>
            </div>
          )}

          <div className="mt-3">
            <Link href={`/works/${workId}`} passHref>
              <Button variant="outline-primary" className="me-2">
                View Details
              </Button>
            </Link>
          </div>

          {showFavouriteBtn && (
            <div className="mt-3">
              <Button
                variant={showAdded ? "primary" : "outline-primary"}
                onClick={favouritesClicked}
              >
                + Favourite{showAdded ? " (added)" : ""}
              </Button>
            </div>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default BookDetails;
