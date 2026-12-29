export function EmptyMat({ children }: { children: string }) {
  return (
    <p className="grid h-72 place-items-center bg-mat p-8 text-center text-sm font-medium text-white lg:h-auto lg:min-h-96 lg:flex-1">
      <span className="max-w-xs">{children}</span>
    </p>
  )
}
