export default function Page({ params }: { params: { stuCode: string } }) {
    const { stuCode } = params;
  return (
    <div>
      <h1 className="text-2xl text-center">
        สวัสดี น.ศ. รหัส {stuCode}
      </h1>
      <hr />
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium, ipsum tempora! Blanditiis inventore deleniti perspiciatis. Vel quo error saepe pariatur.
      </p>
    </div>
  )
}
