import { Link, useForm } from "@inertiajs/react";
import Layout from "../Components/Layout";
export default function News({ posts }) {
    const {data, setData, post, processing, errors, reset} = useForm({
        name: "",
        message: ""
    });
    const handleSubmit = (e) => {
        e.preventDefault();
        post('/news', {
            onSuccess: () => reset()
        });
    }
    return (
        <Layout>
            <h1>News</h1>

            <form onSubmit={handleSubmit}>
                <input value={data.name} type="text" name="name" placeholder="Name" onChange={e => setData('name', e.target.value)}/> 
                {errors.name && <span>{errors.name}</span>}
                <br /><br />

                <textarea value={data.message} name="message" placeholder="Message" onChange={e => setData('message', e.target.value)}></textarea>
                {errors.message && <span>{errors.message}</span>}
                <br /><br />

                <button type="submit">Send</button>
            </form>

            <br /><br />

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