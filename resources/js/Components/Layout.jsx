import MainNav from "./MainNav";

export default function Layout({ children }) {
    return (
        <div>
            <MainNav />

            <div>
                {children}
            </div>

            <footer>
                copyright
            </footer>
        </div>
    );
}