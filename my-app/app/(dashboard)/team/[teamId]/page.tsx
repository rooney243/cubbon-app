import Team from "@/components/Team/Team"

const Page = async ({
  params,
}: {
  params: Promise<{ teamId: string }>
}) => {
  const { teamId } = await params
console.log(teamId);

  return (

    <Team  /> 
  )
}

export default Page