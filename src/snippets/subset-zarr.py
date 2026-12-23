import rioxarray  # noqa: F401 (adds the .rio accessor)
import xarray as xr

url = "__URL__"
ds = xr.open_zarr(url)

x, y = ds.rio.x_dim, ds.rio.y_dim

# Clip a window (East Africa) — subsets every variable in the store
window = ds.sortby(y).sel(
    {x: slice(28, 52), y: slice(-12, 18)}
)

# ...or sample a single point
point = ds.sel({x: 36.8, y: -1.3}, method="nearest")
