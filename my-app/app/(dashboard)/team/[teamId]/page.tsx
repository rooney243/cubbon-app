import Team from "@/components/Team/Team"

const Page = async ({
  params,
}: {
  params: Promise<{ teamId: string }>
}) => {
  const { teamId } = await params

  return (

    <Team teamId={teamId} /> 
  )
}

export default Page