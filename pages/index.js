/*********************************************************************************
 *  WEB422 – Assignment 3
 *
 *  I declare that this assignment is my own work in accordance with Seneca's
 *  Academic Integrity Policy:
 *
 *  https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html
 *
 *  Name: ______________________ Student ID: ______________ Date: ________________
 *
 *  Vercel App (Deployed) Link: _____________________________________________________
 *
 ********************************************************************************/

import { useForm } from "react-hook-form";
import { useRouter } from "next/router";
import { Container, Form, Button, Row, Col, Alert } from "react-bootstrap";
import MainNav from "../components/MainNav";
import PageHeader from "../components/PageHeader";

const Home = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const router = useRouter();

  const onSubmit = (data) => {
    const filteredData = Object.fromEntries(
      Object.entries(data).filter(([key, value]) => value !== ""),
    );
    router.push({
      pathname: "/books",
      query: filteredData,
    });
  };

  return (
    <>
      <MainNav />
      <PageHeader
        text="Book Search"
        subtext="Search for books by author, title, subject, and more."
      />
      <Container>
        <Row className="justify-content-center">
          <Col md={8}>
            <Form onSubmit={handleSubmit(onSubmit)}>
              <Row>
                <Col md={6} className="mb-3">
                  <Form.Group controlId="author">
                    <Form.Label>Author *</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter author name"
                      isInvalid={!!errors.author}
                      {...register("author", {
                        required: "Author is required",
                      })}
                    />
                    {errors.author && (
                      <Form.Control.Feedback type="invalid">
                        {errors.author.message}
                      </Form.Control.Feedback>
                    )}
                  </Form.Group>
                </Col>
                <Col md={6} className="mb-3">
                  <Form.Group controlId="title">
                    <Form.Label>Title</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter book title"
                      {...register("title")}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={6} className="mb-3">
                  <Form.Group controlId="subject">
                    <Form.Label>Subject</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter subject"
                      {...register("subject")}
                    />
                  </Form.Group>
                </Col>
                <Col md={6} className="mb-3">
                  <Form.Group controlId="language">
                    <Form.Label>Language</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter language (e.g., eng)"
                      {...register("language")}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={6} className="mb-3">
                  <Form.Group controlId="first_publish_year">
                    <Form.Label>First Publish Year</Form.Label>
                    <Form.Control
                      type="number"
                      placeholder="Enter year (e.g., 2020)"
                      {...register("first_publish_year")}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <div className="d-grid">
                <Button variant="primary" type="submit" size="lg">
                  Search Books
                </Button>
              </div>
            </Form>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Home;
