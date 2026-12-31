export function formatDuration(seconds: number){
    const total = Math.floor(seconds);
    const minutes = Math.floor(total / 60);
    const rest = String(total%60).padStart(2,"0")

    return `${minutes}:${rest}`
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", { dateStyle: "medium" });
}