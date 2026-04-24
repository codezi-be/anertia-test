import { Link } from "@inertiajs/react";
import Layout from "../../Components/Layout";

export default function Show({ post }) {
    return (
        <Layout>
            <p>
                <Link href="/news">Go Back</Link>
            </p>
            <h3>{post.name}</h3>
            <p>{post.content}</p>
        </Layout>
    );
}