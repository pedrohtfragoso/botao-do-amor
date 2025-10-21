// Arquivo: src/app/layout.jsx

export const metadata = {
  title: "Botão da Saudade",
  description: "Um clique para matar a saudade",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
