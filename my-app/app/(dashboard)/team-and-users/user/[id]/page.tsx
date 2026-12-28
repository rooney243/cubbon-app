import UserProfile from "@/components/UserProfile/UserProfile"

const Page = async({
  params,
}: {
  params: Promise<{ id: string }>
}) => {
  const { id } = await params

  console.log(id);
  
  return <UserProfile id={id} />
}

export default Page