import { Form } from "@inertiajs/react";
import Layout from "../Components/Layout";

export default function Contact() {
    return (
        <Layout>
            <h1>Contact</h1>

            <Form action="/contact" method="post" resetOnSuccess>
            {({ errors, processing, wasSuccessful }) => (
                <div>
                    <div>{wasSuccessful && "Message Sent!"}</div>
                <input name="name" type="text" placeholder="Name" /><br />
                {errors.name && <span>{errors.name}</span>}
                <br/><br/>


                <input name="email" type="email" placeholder="Email" /> <br />
                {errors.email && <span>{errors.email}</span>}
                <br/><br/>

                <textarea name="message" placeholder="Message"></textarea> <br />
                {errors.message && <span>{errors.message}</span>}
                <br/><br/>

                <button type="submit" disabled={processing}>{processing ? "Sending..." : "Send Message" }</button>
                </div>
            )}
            </Form>
        </Layout>
    );
}