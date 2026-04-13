import { useState } from 'react';
import { useRouter } from 'next/router';
import { useForm } from 'react-hook-form';
import { registerUser } from '@/lib/authenticate';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';

export default function Register() {
    const router = useRouter();
    const { register, handleSubmit, formState: { errors }, watch } = useForm();
    const [warning, setWarning] = useState("");
    const password = watch('password');

    async function submitForm(data) {
        try {
            await registerUser(data.userName, data.password, data.password2);
            router.push('/login');
        } catch (err) {
            setWarning("Registration failed. Please try again.");
        }
    }

    return (
        <Container className="mt-4">
            <Card>
                <Card.Body>
                    <Card.Title>Register</Card.Title>
                    <Card.Subtitle className="mb-3 text-muted">Register for an account:</Card.Subtitle>
                    
                    {warning && <Alert variant="danger">{warning}</Alert>}
                    
                    <Form onSubmit={handleSubmit(submitForm)}>
                        <Form.Group className="mb-3">
                            <Form.Label>Username</Form.Label>
                            <Form.Control 
                                type="text" 
                                {...register("userName", { required: true, maxLength: 25 })}
                                className={errors.userName ? "is-invalid" : ""}
                            />
                            {errors.userName && <div className="invalid-feedback">Username is required</div>}
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Password</Form.Label>
                            <Form.Control 
                                type="password" 
                                {...register("password", { required: true, minLength: 6 })}
                                className={errors.password ? "is-invalid" : ""}
                            />
                            {errors.password && <div className="invalid-feedback">Password is required (min 6 characters)</div>}
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Confirm Password</Form.Label>
                            <Form.Control 
                                type="password" 
                                {...register("password2", { 
                                    required: true, 
                                    validate: value => value === password || "Passwords do not match"
                                })}
                                className={errors.password2 ? "is-invalid" : ""}
                            />
                            {errors.password2 && <div className="invalid-feedback">{errors.password2.message}</div>}
                        </Form.Group>

                        <Button variant="primary" type="submit">
                            Register
                        </Button>
                    </Form>
                </Card.Body>
            </Card>
        </Container>
    );
}
