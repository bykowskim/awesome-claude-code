"""Authentication dependency for the dashboard API.

This module provides a simple token-based auth dependency.
Replace with your organization's auth system (OAuth2, SAML, etc.) in production.
"""

from __future__ import annotations

from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

security = HTTPBearer(auto_error=False)

# In production, replace with real user lookup / JWT validation.
VALID_TOKENS: set[str] = {"dev-token"}


_security_dep = Depends(security)


async def require_auth(
    credentials: HTTPAuthorizationCredentials | None = _security_dep,
) -> str:
    """Validate the bearer token and return the user identifier.

    Raises 401 if the token is missing or invalid.
    """
    if credentials is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing authorization header",
        )
    token = credentials.credentials
    if token not in VALID_TOKENS:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
        )
    return token
