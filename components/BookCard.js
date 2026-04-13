import useSWR from 'swr';
import { Card, Button } from 'react-bootstrap';
import Link from 'next/link';
import Error from 'next/error';

const BookCard = ({ workId }) => {
  const { data, error } = useSWR(`https://openlibrary.org/works/${workId}.json`);

  if (error || !data) {
    return <Error statusCode={404} />;
  }

  const coverId = data.covers?.[0];
  const coverUrl = coverId ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg` : '/placeholder-book.png';

  return (
    <Card className="h-100">
      <Card.Img
        variant="top"
        src={coverUrl}
        alt={`Cover of ${data.title || 'Unknown Book'}`}
        style={{ height: '200px', objectFit: 'cover' }}
        onError={(e) => {
          e.target.src = '/placeholder-book.png';
        }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="text-truncate">
          {data.title || 'Unknown Title'}
        </Card.Title>
        <Card.Text className="text-muted">
          Published: {data.first_publish_date || 'N/A'}
        </Card.Text>
        <div className="mt-auto">
          <Link href={`/works/${workId}`} passHref>
            <Button variant="outline-primary" size="sm" className="w-100">
              View Details
            </Button>
          </Link>
        </div>
      </Card.Body>
    </Card>
  );
};

export default BookCard;
