export function run() {
  const environment = process.env.NODE_ENV;
  return `NODE_ENV: ${environment}`;
}
