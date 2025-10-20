export type ID = number

export enum TipoContenido {
  TV = "TV",
  Pelicula = "Pelicula",
  Serie = "Serie",
}

export interface BaseEntity {
  id?: ID
  status: boolean
  created_at?: string
  updated_at?: string
}

/**
 * Tipos derivados de los payloads del documento (request/response) [^1]
 */
export interface Tenant extends BaseEntity {
  name: string
  admin_email: string
  admin_password?: string
  xtream_base_url?: string
  vpn_url?: string
  servers_count?: number
  users_count?: number
}

export interface Server extends BaseEntity {
  tenant_id: ID
  name: string
  xtream_base_url: string
  app_identifier?: string
  // NUEVO: soporte VPN URL opcional en servidores
  vpn_url?: string | null
  tenant?: Pick<Tenant, "id" | "name">
  users_count?: number
}

export interface Category extends BaseEntity {
  server_id: ID
  name: string
  tipo_contenido: TipoContenido
  server?: Pick<Server, "id" | "name" | "xtream_base_url">
  channels_count?: number
}

export interface Channel extends BaseEntity {
  category_id: ID
  name: string
  url: string
  url_imagen?: string
  tipo_contenido?: TipoContenido
  category?: Pick<Category, "id" | "name" | "server_id">
}

export interface Plan extends BaseEntity {
  tenant_id?: ID
  name: string
  description?: string
  channels_count?: number
  users_count?: number
}

export interface User extends BaseEntity {
  tenant_id: ID
  username: string
  password?: string
  servers?: Array<Pick<Server, "id" | "name" | "xtream_base_url" | "app_identifier" | "status">>
  server_ids?: ID[]
  servers_count?: number
}

/* Props estándar según especificación del workspace */
export interface ListProps<T> {
  data: T[]
  loading: boolean
  error?: string | null
  onItemClick?: (item: T) => void
  onRefresh?: () => void
}

export interface CardProps<T> {
  data: T
  variant?: "default" | "compact"
  size?: "sm" | "md" | "lg"
  onClick?: () => void
}

export interface FormProps<T> {
  initialData?: Partial<T>
  onSubmit: (values: T) => void
  onCancel: () => void
  loading?: boolean
}
