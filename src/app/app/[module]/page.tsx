import { notFound } from "next/navigation";
import ModulePage from "@/components/ModulePage";
import { moduleMap } from "@/lib/modules";

export default async function ModuleRoute({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  const { module: moduleKey } = await params;
  const moduleConfig = moduleMap.get(moduleKey);
  if (!moduleConfig) {
    notFound();
  }

  return <ModulePage module={moduleConfig} />;
}
