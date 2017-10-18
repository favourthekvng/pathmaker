import { Button, Card, Text, Title } from "@mantine/core";

export default function Home() {
  return (
    <main style={{ maxWidth: 600, margin: "80px auto", padding: 24 }}>
      <Card shadow="sm" padding="xl" radius="md" withBorder>
        <Title order={2}>Pathmaker</Title>

        <Text c="dimmed" mt="sm">
          Build better onboarding experiences for your users.
        </Text>

        <Button mt="lg">
          Get started
        </Button>
      </Card>
    </main>
  );
}