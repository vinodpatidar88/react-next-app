export default function Footer(){
    return (
        <footer className="w-full h-24 border-t flex items-center justify-center">
        <a
            className="flex items-center justify-center gap-2"
            href="https://vercel.com?utm_source=create-next-app&utm_medium=default-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
        >
            Powered by{" "}
            <span className="h-4">
            {/* <img src="/vercel.svg" alt="Vercel Logo" className="h-full" /> */}
            </span>
        </a>
        </footer>
    )
}