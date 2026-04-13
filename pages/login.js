import { useState } from 'react';
import { useRouter } from 'next/router';
import { useForm } from 'react-hook-form';
import { authenticateUser } from '@/lib/authenticate';
import { getFavourites } from '@/lib/userData';
import { useAtom } from 'jotai';
import { favouritesAtom } from '@/store';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';

export default function Login() {
    const router = useRouter();
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [warning, setWarning] = useState("");
    const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);

    async function updateAtom() {
        setFavouritesList(await getFavourites());
    }

    async function submitForm(data) {
        try {
            await authenticateUser(data.userName, data.password);
            await updateAtom();
            router.push('/');
        } catch (err) {
            setWarning("Invalid username/password");
        }
    }

    return (
        <Container className="mt-4">
            <Card>
                <Card.Body>
                    <Card.Title>Login</Card.Title>
                    <Card.Subtitle className="mb-3 text-muted">Login to your account:</Card.Subtitle>
                    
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

                        <Button variant="primary" type="submit">
                            Login
                        </Button>
                    </Form>
                </Card.Body>
            </Card>
        </Container>
    );
}
