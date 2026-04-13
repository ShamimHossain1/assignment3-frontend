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
import { useState, useEffect } from "react";
import {
  Container,
  Form,
  Button,
  Row,
  Col,
  Alert,
  Badge,
} from "react-bootstrap";
import MainNav from "../components/MainNav";
import PageHeader from "../components/PageHeader";

const Home = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const router = useRouter();
  const [serverStatus, setServerStatus] = useState({
    loading: true,
    status: null,
    dbStatus: null,
  });

  useEffect(() => {
    checkServerStatus();
  }, []);

  const checkServerStatus = async () => {
    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/user";

      // Check server health
      const healthResponse = await fetch(
        `${apiUrl.replace("/api/user", "")}/api/health`,
      );
      const healthData = await healthResponse.json();

      // Check database
      const dbResponse = await fetch(
        `${apiUrl.replace("/api/user", "")}/api/test-db`,
      );
      const dbData = await dbResponse.json();

      setServerStatus({
        loading: false,
        status: healthData.status,
        dbStatus: dbData.status,
      });
    } catch (error) {
      setServerStatus({
        loading: false,
        status: "ERROR",
        dbStatus: "ERROR",
      });
    }
  };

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

      {/* Server Status */}
      <Container className="mb-4">
        <Row className="justify-content-center">
          <Col md={8}>
            <div className="text-center">
              <h6>Server Status</h6>
              {serverStatus.loading ? (
                <Badge bg="warning">Checking...</Badge>
              ) : (
                <div>
                  <Badge
                    bg={serverStatus.status === "OK" ? "success" : "danger"}
                    className="me-2"
                  >
                    API: {serverStatus.status}
                  </Badge>
                  <Badge
                    bg={serverStatus.dbStatus === "OK" ? "success" : "danger"}
                  >
                    Database: {serverStatus.dbStatus}
                  </Badge>
                  <div className="mt-2">
                    <small className="text-muted">
                      {serverStatus.status === "OK" &&
                      serverStatus.dbStatus === "OK"
                        ? "✅ All systems operational"
                        : "⚠️ Some services may be unavailable"}
                    </small>
                  </div>
                </div>
              )}
            </div>
          </Col>
        </Row>
      </Container>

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
