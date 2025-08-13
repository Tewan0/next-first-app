export default function Page({ params }: { params: { teacherID: string } }) {
    const { teacherID } = params;
  return (
    <div>
      <h1 className="text-2xl text-center">
        สวัสดี อาจารย์ รหัส {teacherID}
      </h1>
      <hr />
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium, ipsum tempora! Blanditiis inventore deleniti perspiciatis. Vel quo error saepe pariatur.
      </p>
    </div>
  )
}
