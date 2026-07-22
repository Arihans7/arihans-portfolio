import Container from "../ui/Container";

export default function Hero() {
  return (
    <section className="flex min-h-screen items-center">
      <Container>
        <div>

          <p className="mb-6 text-lg text-neutral-500">
            Information Technology Engineer
          </p>

          <h1 className="text-7xl font-black leading-none md:text-9xl">
            ARIHANS
          </h1>

          <h1 className="mb-10 text-7xl font-black leading-none md:text-9xl">
            KHOT
          </h1>

          <p className="max-w-xl text-lg leading-8 text-neutral-600">
            Passionate about creating premium digital experiences,
            AI applications, and scalable full-stack products.
          </p>

        </div>
      </Container>
    </section>
  );
}