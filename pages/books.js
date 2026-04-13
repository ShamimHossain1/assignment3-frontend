import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import useSWR from "swr";
import { Container, Table, Pagination, Alert, Spinner } from "react-bootstrap";
import MainNav from "../components/MainNav";
import PageHeader from "../components/PageHeader";
import Link from "next/link";

const fetcher = (url) => fetch(url).then((res) => res.json());

const Books = () => {
  const router = useRouter();
  const [page, setPage] = useState(1);

  // Don't generate URL until router is ready
  if (!router.isReady) {
    return (
      <>
        <MainNav />
        <Container className="my-4">
          <Spinner animation="border" />
          <p className="mt-2">Loading...</p>
        </Container>
      </>
    );
  }

  const queryString = new URLSearchParams(router.query).toString();
  const searchUrl = queryString
    ? `https://openlibrary.org/search.json?${queryString}&page=${page}&limit=10`
    : null;

  const { data, error } = useSWR(searchUrl, fetcher);

  useEffect(() => {
    setPage(1);
  }, [router.query]);

  if (!queryString) {
    return (
      <>
        <MainNav />
        <Container className="my-4">
          <Alert variant="info">
            Please perform a search from the <Link href="/">home page</Link>.
          </Alert>
        </Container>
      </>
    );
  }

  if (error) {
    return (
      <>
        <MainNav />
        <Container className="my-4">
          <Alert variant="danger">
            Error loading search results. Please try again.
          </Alert>
        </Container>
      </>
    );
  }

  if (!data) {
    return (
      <>
        <MainNav />
        <Container className="my-4">
          <Spinner animation="border" />
          <p className="mt-2">Loading search results...</p>
        </Container>
      </>
    );
  }

  const books = data.docs || [];
  const numFound = data.numFound || 0;
  const totalPages = Math.ceil(numFound / 10);

  const getQueryDescription = () => {
    const params = Object.entries(router.query)
      .filter(([key, value]) => value !== "")
      .map(([key, value]) => `${key}: ${value}`)
      .join(", ");
    return params || "No search criteria";
  };

  return (
    <>
      <MainNav />
      <PageHeader
        text="Search Results"
        subtext={`${numFound} books found (${getQueryDescription()})`}
      />
      <Container>
        {books.length === 0 ? (
          <Alert variant="warning">
            No books found matching your search criteria.
          </Alert>
        ) : (
          <>
            <Table striped hover responsive>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Author</th>
                  <th>First Published</th>
                  <th>Editions</th>
                </tr>
              </thead>
              <tbody>
                {books.map((book) => (
                  <tr key={book.key}>
                    <td>
                      <Link href={`/works/${book.key.replace("/works/", "")}`}>
                        {book.title || "Unknown Title"}
                      </Link>
                    </td>
                    <td>{book.author_name?.join(", ") || "Unknown Author"}</td>
                    <td>{book.first_publish_year || "N/A"}</td>
                    <td>{book.edition_count || 0}</td>
                  </tr>
                ))}
              </tbody>
            </Table>

            {totalPages > 1 && (
              <div className="d-flex justify-content-center">
                <Pagination>
                  <Pagination.Prev
                    onClick={() => setPage(Math.max(1, page - 1))}
                    disabled={page === 1}
                  />
                  {[...Array(Math.min(5, totalPages))].map((_, index) => {
                    const pageNum = index + 1;
                    return (
                      <Pagination.Item
                        key={pageNum}
                        active={pageNum === page}
                        onClick={() => setPage(pageNum)}
                      >
                        {pageNum}
                      </Pagination.Item>
                    );
                  })}
                  {totalPages > 5 && <Pagination.Ellipsis />}
                  <Pagination.Next
                    onClick={() => setPage(Math.min(totalPages, page + 1))}
                    disabled={page === totalPages}
                  />
                </Pagination>
              </div>
            )}
          </>
        )}
      </Container>
    </>
  );
};

export default Books;
