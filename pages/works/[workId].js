import { useRouter } from "next/router";
import useSWR from "swr";
import { Container, Spinner, Alert } from "react-bootstrap";
import MainNav from "../../components/MainNav";
import BookDetails from "../../components/BookDetails";

const fetcher = (url) => fetch(url).then((res) => res.json());

const WorkDetail = () => {
  const router = useRouter();
  const { workId } = router.query;

  // Don't try to fetch until router is ready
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

  const { data, error } = useSWR(
    workId ? `https://openlibrary.org/works/${workId}.json` : null,
    fetcher,
  );

  if (error) {
    return (
      <>
        <MainNav />
        <Container className="my-4">
          <Alert variant="danger">
            Error loading book details. Please try again.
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
          <p className="mt-2">Loading book details...</p>
        </Container>
      </>
    );
  }

  return (
    <>
      <MainNav />
      <BookDetails book={data} workId={workId} />
    </>
  );
};

export default WorkDetail;
