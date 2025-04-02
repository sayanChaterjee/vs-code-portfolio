
export interface Project {
  title: string;
  description: string;
  logo: string;
  link: string;
  slug: string;
}


export interface User {
  login: string;
  avatar_url: string;
  public_repos: number;
  followers: number;
}
