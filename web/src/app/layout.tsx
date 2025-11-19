export const metadata = {
  title: "PoemBook Engine",
  description: "PoemBook Engine Web Interface",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
