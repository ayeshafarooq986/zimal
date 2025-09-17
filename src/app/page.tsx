export default function Home() {
  return (
    <main className="text-center">
      <h1>Home Page</h1>
      
      {/* 👇 yahan image show hogi */}
      <img
        src="/front.jpg"   // image public/mypic.png me rakhi hogi
        alt="Home Pic"
        width={50}
        height={50}
        className="mx-auto my-4"
      />

      <p>Welcome! This is the Home page of our website.</p>
    </main>
  );
}
