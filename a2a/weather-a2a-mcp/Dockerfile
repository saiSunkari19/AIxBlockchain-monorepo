FROM --platform=linux/amd64 python:3.11-slim-bookworm

# Create non-root user first
RUN useradd -m -u 1000 user

# Install uv as root
RUN pip install --no-cache-dir uv

# Set working directory and change ownership
WORKDIR /app
RUN chown -R user:user /app

# Switch to user BEFORE installing dependencies
USER user

# Copy dependency files
COPY --chown=user:user pyproject.toml ./

# Install dependencies as user (creates .venv owned by user)
RUN uv sync --no-dev

# Copy application code
COPY --chown=user:user . /app

EXPOSE 7860
ENV PATH="/app/.venv/bin:$PATH"

CMD ["uv", "run", "-m", "app", "--host", "0.0.0.0", "--port", "7860"]
