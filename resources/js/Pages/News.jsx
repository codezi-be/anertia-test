import { Link } from "@inertiajs/react";
import Layout from "../Components/Layout";
export default function News({ posts }) {
    return (
        <Layout>
            <h1>News</h1>
            <ul>
                {posts.map((post) => (
                    <li key={post.id}>
                        <Link href={`/news/${post.id}`}>{post.name}</Link>
                    </li>
                ))}
            </ul>
        </Layout>
    );
}