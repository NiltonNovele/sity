/* Placeholder for legal pages and 404. Replace the copy once the agency supplies the final documents. */
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Footer, Header } from "@/components/sity";

export default function Legal({ title, notFound }: { title: string; notFound?: boolean }) {
  return (
    <div className="sity">
      <Header onBook={() => { window.location.href = "/contact"; }} />
      <main>
        <section className="page-hero dark" style={{ minHeight: "70svh" }}>
          <div className="wrap">
            <p className="label">{notFound ? "404" : "Legal"}</p>
            <h1 className="h1">{title}</h1>
            <p className="lead">{notFound ? "A página que procura não existe ou foi movida." : "Este documento está em preparação e será publicado em breve. Para qualquer questão sobre os seus dados, contacte-nos directamente."}</p>
            <Link href="/" className="btn btn-o" style={{ marginTop: 32 }}>Voltar ao início <ArrowRight size={17} /></Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
