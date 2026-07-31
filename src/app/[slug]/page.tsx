const Slug = async ({params, searchParams}:{searchParams:Promise<any>; params:Promise<{slug:string}>}) => {
    const {slug} = await params;
    console.log("??>> params",slug)
    return <div>The page is :- {slug}</div>
}

export default Slug;