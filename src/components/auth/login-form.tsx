"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useFormValidation } from "@/hooks/use-form-validation"
import { useAuth } from "@/hooks/use-auth"
import { Loader2, Tv } from "lucide-react"
import { LoginCredentials } from "@/lib/auth"

// Schema basado en POST /admin/login de la documentación [^4]
const loginSchema = z.object({
  admin_email: z.string().email("Email inválido"),
  admin_password: z.string().min(1, "Contraseña requerida"),
})

type LoginFormValues = z.infer<typeof loginSchema>

export default function LoginForm() {
  const router = useRouter()
  const { login } = useAuth()
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const form = useFormValidation(loginSchema, {
    admin_email: "",
    admin_password: "",
  })

  const handleSubmit = form.handleSubmit(async (values: LoginCredentials) => {
    setLoading(true)
    setError(null)

    try {
      await login(values)
      router.push("/dashboard")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al iniciar sesión")
    } finally {
      setLoading(false)
    }
  })

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary text-primary-foreground">
              <Tv className="w-6 h-6" />
            </div>
          </div>
          <CardTitle className="text-2xl">Iniciar Sesión</CardTitle>
          <CardDescription>Accede a tu panel de administración IPTV</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="admin_email">Email del Administrador</Label>
              <Input
                id="admin_email"
                type="email"
                placeholder="admin@miempresa.com"
                {...form.register("admin_email")}
                disabled={loading}
              />
              {form.formState.errors.admin_email && (
                <p className="text-sm text-destructive">{form.formState.errors.admin_email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="admin_password">Contraseña</Label>
              <Input
                id="admin_password"
                type="password"
                placeholder="••••••••"
                {...form.register("admin_password")}
                disabled={loading}
              />
              {form.formState.errors.admin_password && (
                <p className="text-sm text-destructive">{form.formState.errors.admin_password.message}</p>
              )}
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {loading ? "Iniciando sesión..." : "Iniciar Sesión"}
            </Button>

            <div className="text-center text-sm text-muted-foreground">
              ¿No tienes una cuenta?{" "}
              <Button variant="link" className="p-0 h-auto" onClick={() => router.push("/registro")}>
                Registrar nuevo tenant
              </Button>
            </div>

            <div className="text-center text-xs text-muted-foreground border-t pt-4">
              <strong>Demo:</strong> admin@demo.com / 123456
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
